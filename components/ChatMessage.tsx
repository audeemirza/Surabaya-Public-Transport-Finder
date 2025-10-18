import React from 'react';
import { Message, Sender } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const wrapperClasses = isUser ? 'flex justify-end items-end' : 'flex justify-start items-end';
  const bubbleClasses = isUser
    ? 'bg-blue-500 text-white rounded-t-2xl rounded-bl-2xl'
    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-t-2xl rounded-br-2xl';
  const avatarClasses = isUser ? 'ml-3' : 'mr-3';

  const Avatar = () => (
    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${avatarClasses} ${isUser ? 'bg-blue-200' : 'bg-gray-300'}`}>
      {isUser ? <UserIcon /> : <BotIcon />}
    </div>
  );

  return (
    <div className={`${wrapperClasses} group`}>
        {!isUser && <Avatar />}
        <div className={`max-w-md px-4 py-3 shadow-md ${bubbleClasses}`}>
            <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        </div>
        {isUser && <Avatar />}
    </div>
  );
};

export default ChatMessage;
