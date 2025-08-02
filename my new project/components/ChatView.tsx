import React, { useState, useEffect, useRef, useMemo } from 'react';
import { EMPLOYEES, MESSAGES } from '../constants';
import { Employee, DirectMessage, Message, EmployeeStatus } from '../types';
import { SendIcon } from './Icons';

const ChatView: React.FC = () => {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<DirectMessage[]>(MESSAGES);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const filteredEmployees = useMemo(() => {
    return EMPLOYEES.filter(employee =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);
  
  const selectedEmployee = useMemo(() => {
    return EMPLOYEES.find(e => e.id === selectedEmployeeId);
  }, [selectedEmployeeId]);

  const currentConversation = useMemo(() => {
    return conversations.find(c => c.employeeId === selectedEmployeeId);
  }, [selectedEmployeeId, conversations]);

  useEffect(() => {
    scrollToBottom();
  }, [currentConversation]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedEmployeeId) return;

    const message: Message = {
      sender: 'admin',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const conversationExists = conversations.some(c => c.employeeId === selectedEmployeeId);

    if (conversationExists) {
      setConversations(prev =>
        prev.map(c =>
          c.employeeId === selectedEmployeeId
            ? { ...c, messages: [...c.messages, message] }
            : c
        )
      );
    } else {
      const newConversation: DirectMessage = {
        id: `CONVO${conversations.length + 1}`,
        employeeId: selectedEmployeeId,
        messages: [message],
      };
      setConversations(prev => [...prev, newConversation]);
    }

    setNewMessage('');
  };

  return (
    <div className="flex h-full max-h-[calc(100vh-120px)] bg-white dark:bg-dark-card rounded-xl shadow-lg overflow-hidden">
      {/* Conversation List Panel */}
      <div className="w-full sm:w-1/3 flex flex-col border-r border-gray-200 dark:border-gray-700">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Conversations</h2>
          <input
            type="text"
            placeholder="Search staff..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full mt-2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredEmployees.map(employee => {
            const lastMessage = conversations.find(c => c.employeeId === employee.id)?.messages.slice(-1)[0];
            return (
              <div
                key={employee.id}
                onClick={() => setSelectedEmployeeId(employee.id)}
                className={`flex items-center p-4 cursor-pointer border-l-4 ${
                  selectedEmployeeId === employee.id
                    ? 'bg-gray-100 dark:bg-gray-800 border-primary dark:border-primary'
                    : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <img src={employee.avatarUrl} alt={employee.name} className="w-12 h-12 rounded-full mr-4" />
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold text-gray-800 dark:text-white truncate">{employee.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{lastMessage?.content || 'No messages yet'}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Panel */}
      <div className="hidden sm:w-2/3 sm:flex flex-col">
        {selectedEmployee ? (
          <>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center">
              <img src={selectedEmployee.avatarUrl} alt={selectedEmployee.name} className="w-12 h-12 rounded-full mr-4" />
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">{selectedEmployee.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                  <span className={`w-2 h-2 rounded-full mr-2 ${selectedEmployee.status === EmployeeStatus.Active ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                  {selectedEmployee.status}
                </p>
              </div>
            </div>
            <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-gray-50 dark:bg-dark-bg">
                {currentConversation?.messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-3 ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'employee' && <img src={selectedEmployee.avatarUrl} alt="Avatar" className="w-8 h-8 rounded-full" />}
                        <div className={`max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${
                            msg.sender === 'admin'
                            ? 'bg-primary text-black rounded-br-none'
                            : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-dark-text rounded-bl-none'
                        }`}>
                            <p style={{whiteSpace: 'pre-wrap'}}>{msg.content}</p>
                            <p className={`text-xs mt-1 ${msg.sender === 'admin' ? 'text-amber-900' : 'text-gray-400 dark:text-gray-500'}`}>{msg.timestamp}</p>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card">
              <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary"
                  aria-label="Chat input"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="p-2.5 bg-primary text-black rounded-full transition-colors duration-200 enabled:hover:bg-primary-dark disabled:bg-gray-400 dark:disabled:bg-gray-600"
                  aria-label="Send message"
                >
                  <SendIcon className="w-5 h-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <p>Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatView;