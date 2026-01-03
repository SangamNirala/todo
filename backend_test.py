#!/usr/bin/env python3
"""
Backend API Testing Script for Todo Application
Tests the /api/chat endpoint functionality
"""

import requests
import json
import sys
import os
from typing import Dict, Any

# Get backend URL from frontend .env file
def get_backend_url():
    """Read REACT_APP_BACKEND_URL from frontend/.env"""
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None
    return None

class ChatAPITester:
    def __init__(self):
        self.backend_url = get_backend_url()
        if not self.backend_url:
            raise Exception("Could not find REACT_APP_BACKEND_URL in frontend/.env")
        
        self.chat_endpoint = f"{self.backend_url}/api/chat"
        self.test_results = []
        
    def log_test(self, test_name: str, success: bool, details: str):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        result = {
            "test": test_name,
            "status": status,
            "details": details
        }
        self.test_results.append(result)
        print(f"{status}: {test_name}")
        print(f"   Details: {details}")
        print()

    def test_basic_chat_request(self):
        """Test basic chat request with task-related content"""
        test_name = "Basic Chat Request with Task Content"
        
        payload = {
            "message": "What tasks do I have?",
            "pageContent": "Todo List\nTasks:\n- Buy groceries\n- Read book\n- Exercise",
            "history": []
        }
        
        try:
            response = requests.post(
                self.chat_endpoint,
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                
                # Check response format
                if "response" in data and isinstance(data["response"], str):
                    # Check if response contains task-related information
                    response_text = data["response"].lower()
                    task_keywords = ["task", "groceries", "book", "exercise"]
                    
                    if any(keyword in response_text for keyword in task_keywords):
                        self.log_test(test_name, True, 
                                    f"Status: {response.status_code}, Response contains task information: {data['response'][:100]}...")
                    else:
                        self.log_test(test_name, False, 
                                    f"Status: {response.status_code}, Response doesn't contain task information: {data['response'][:100]}...")
                else:
                    self.log_test(test_name, False, 
                                f"Status: {response.status_code}, Invalid response format: {data}")
            else:
                self.log_test(test_name, False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                
        except requests.exceptions.RequestException as e:
            self.log_test(test_name, False, f"Request failed: {str(e)}")
        except Exception as e:
            self.log_test(test_name, False, f"Unexpected error: {str(e)}")

    def test_empty_page_content(self):
        """Test chat request with empty pageContent"""
        test_name = "Chat Request with Empty Page Content"
        
        payload = {
            "message": "Hello, can you help me?",
            "pageContent": "",
            "history": []
        }
        
        try:
            response = requests.post(
                self.chat_endpoint,
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                
                if "response" in data and isinstance(data["response"], str) and len(data["response"]) > 0:
                    self.log_test(test_name, True, 
                                f"Status: {response.status_code}, AI responded appropriately: {data['response'][:100]}...")
                else:
                    self.log_test(test_name, False, 
                                f"Status: {response.status_code}, Empty or invalid response: {data}")
            else:
                self.log_test(test_name, False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                
        except requests.exceptions.RequestException as e:
            self.log_test(test_name, False, f"Request failed: {str(e)}")
        except Exception as e:
            self.log_test(test_name, False, f"Unexpected error: {str(e)}")

    def test_conversation_history(self):
        """Test chat request with conversation history"""
        test_name = "Chat Request with Conversation History"
        
        payload = {
            "message": "What about the exercise task?",
            "pageContent": "Todo List\nTasks:\n- Buy groceries (completed)\n- Read book\n- Exercise",
            "history": [
                {"role": "user", "text": "What tasks do I have?"},
                {"role": "assistant", "text": "You have three tasks: buy groceries, read book, and exercise."}
            ]
        }
        
        try:
            response = requests.post(
                self.chat_endpoint,
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                
                if "response" in data and isinstance(data["response"], str):
                    response_text = data["response"].lower()
                    
                    # Check if response references exercise task
                    if "exercise" in response_text:
                        self.log_test(test_name, True, 
                                    f"Status: {response.status_code}, AI handled history and responded about exercise: {data['response'][:100]}...")
                    else:
                        self.log_test(test_name, False, 
                                    f"Status: {response.status_code}, AI didn't reference exercise task: {data['response'][:100]}...")
                else:
                    self.log_test(test_name, False, 
                                f"Status: {response.status_code}, Invalid response format: {data}")
            else:
                self.log_test(test_name, False, 
                            f"Status: {response.status_code}, Response: {response.text}")
                
        except requests.exceptions.RequestException as e:
            self.log_test(test_name, False, f"Request failed: {str(e)}")
        except Exception as e:
            self.log_test(test_name, False, f"Unexpected error: {str(e)}")

    def test_malformed_request(self):
        """Test chat endpoint with malformed request"""
        test_name = "Malformed Request Handling"
        
        payload = {
            "message": "Test message"
            # Missing pageContent and history
        }
        
        try:
            response = requests.post(
                self.chat_endpoint,
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            # Should either work with defaults or return proper error
            if response.status_code == 200:
                data = response.json()
                if "response" in data:
                    self.log_test(test_name, True, 
                                f"Status: {response.status_code}, Handled missing fields gracefully")
                else:
                    self.log_test(test_name, False, 
                                f"Status: {response.status_code}, Invalid response format: {data}")
            elif response.status_code == 422:  # Validation error
                self.log_test(test_name, True, 
                            f"Status: {response.status_code}, Proper validation error returned")
            else:
                self.log_test(test_name, False, 
                            f"Status: {response.status_code}, Unexpected error: {response.text}")
                
        except requests.exceptions.RequestException as e:
            self.log_test(test_name, False, f"Request failed: {str(e)}")
        except Exception as e:
            self.log_test(test_name, False, f"Unexpected error: {str(e)}")

    def test_large_content(self):
        """Test chat endpoint with large page content"""
        test_name = "Large Page Content Handling"
        
        # Create large content
        large_content = "Todo List\n" + "\n".join([f"- Task {i}: Do something important {i}" for i in range(1000)])
        
        payload = {
            "message": "How many tasks do I have?",
            "pageContent": large_content,
            "history": []
        }
        
        try:
            response = requests.post(
                self.chat_endpoint,
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=60  # Longer timeout for large content
            )
            
            if response.status_code == 200:
                data = response.json()
                
                if "response" in data and isinstance(data["response"], str):
                    self.log_test(test_name, True, 
                                f"Status: {response.status_code}, Handled large content successfully")
                else:
                    self.log_test(test_name, False, 
                                f"Status: {response.status_code}, Invalid response format: {data}")
            else:
                self.log_test(test_name, False, 
                            f"Status: {response.status_code}, Failed with large content: {response.text}")
                
        except requests.exceptions.RequestException as e:
            self.log_test(test_name, False, f"Request failed: {str(e)}")
        except Exception as e:
            self.log_test(test_name, False, f"Unexpected error: {str(e)}")

    def run_all_tests(self):
        """Run all chat API tests"""
        print(f"🚀 Starting Chat API Tests")
        print(f"Backend URL: {self.backend_url}")
        print(f"Chat Endpoint: {self.chat_endpoint}")
        print("=" * 60)
        
        # Run all tests
        self.test_basic_chat_request()
        self.test_empty_page_content()
        self.test_conversation_history()
        self.test_malformed_request()
        self.test_large_content()
        
        # Summary
        print("=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        passed = sum(1 for result in self.test_results if "✅ PASS" in result["status"])
        failed = sum(1 for result in self.test_results if "❌ FAIL" in result["status"])
        
        print(f"Total Tests: {len(self.test_results)}")
        print(f"Passed: {passed}")
        print(f"Failed: {failed}")
        
        if failed > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if "❌ FAIL" in result["status"]:
                    print(f"  - {result['test']}: {result['details']}")
        
        return failed == 0

def main():
    """Main test execution"""
    try:
        tester = ChatAPITester()
        success = tester.run_all_tests()
        
        if success:
            print("\n🎉 All tests passed!")
            sys.exit(0)
        else:
            print("\n💥 Some tests failed!")
            sys.exit(1)
            
    except Exception as e:
        print(f"❌ Test setup failed: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    main()