import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import {
  BaseDirectory,
  exists,
  mkdir,
  readTextFile,
  writeTextFile
} from '@tauri-apps/plugin-fs'

function requiredElement(selector) {
  const element = document.querySelector(selector)

  if (!element) {
    throw new Error(`Missing required element: ${selector}`)
  }

  return element
}

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="container">
      <h1>Notes</h1>
        <label for="note">Your note</label>
        <textarea id="note" rows="14"></textarea>
        <div>
          <span id="status" aria-live="polite"></span>
          <button id="save" type="button">Save</button>
        </div>
    </main>
  );
}

export default App;
