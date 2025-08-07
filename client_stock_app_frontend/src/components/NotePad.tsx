// This component can be adapted to implement real-time chat functionality using WebSockets.
// By establishing a WebSocket connection, it can send user inputs to a server and receive messages,
// updating the UI in real time to display the conversation.

import React, { useState } from 'react';
import styled from 'styled-components';

const NoteTitle = styled.h2`
  color: #333;
  margin-bottom: 1.2rem;
`;

const NotepadContainer = styled.div`
  grid-area: 2 / 2 / 3 / 3;
  padding: 20px;
  width: auto;
  max-width: 600px;
  overflow-y: auto;
  margin-right: 10px;
  margin-left: 10px;
`;

const TextArea = styled.textarea`
  width: 95%;
  height: 170px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  resize: none;
`;

const NotePad: React.FC = () => {
  const [text, setText] = useState<string>('');

  const handleChange = (evt: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(evt.target.value);
  };

  return (
    <NotepadContainer>
      <NoteTitle>Note</NoteTitle>
      <TextArea value={text} onChange={handleChange} />
    </NotepadContainer>
  );
};

export default NotePad;
