import { useRef, useEffect, useState } from "react";
import { PixelEditor, Pencil } from "@curtishughes/pixel-editor";
import { Edit, EditOff, Undo, Redo, Clear, Square } from "@mui/icons-material";

export default function App() {
  const editorRef = useRef<HTMLCanvasElement | null>(null);
  const [editor, setEditor] = useState<PixelEditor | null>(null);

  const [x, setX] = useState(16);

  const [color, setColor] = useState("black");

  useEffect(() => {
    if (!editorRef.current) return;

    const newEditor = new PixelEditor(
      editorRef.current,
      x,
      x,
      new Pencil(color)
    );
    setEditor(newEditor);

    return () => {};
  }, [x]);

  useEffect(() => {
    if (!editor) return;
    editor.tool = new Pencil(color);
  }, [color, editor]);

  return (
    <div
      style={{
        alignContent: "center",
        justifyContent: "center",
        width: "98vw",
      }}
    >
      <div>
        <label
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
            paddingBottom: "3px",
          }}
        >
          Grid size:
          <input
            type="number"
            value={x}
            onChange={(e) => setX(Number(e.target.value) || 1)}
            style={{
              background: "RGB(200,200,200)",
              borderRadius: "10px",
              border: "1px solid black",
              marginBottom: "5px",
            }}
          />
        </label>
      </div>
      <div>
        <button
          onClick={() => editor && (editor.tool = new Pencil(color))}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Edit sx={{ color: color, fontSize: "50px" }} />
        </button>
        <button
          onClick={() => editor && (editor.tool = new Pencil())}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <EditOff sx={{ color: "black", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => editor && editor.undo()}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Undo sx={{ color: "black", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => editor && editor.redo()}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Redo sx={{ color: "black", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => editor && editor.clear()}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Clear sx={{ color: "black", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("black");
            setColor("black");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "black", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("grey");
            setColor("grey");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "grey", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("red");
            setColor("red");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "red", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("orange");
            setColor("orange");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "orange", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("yellow");
            setColor("yellow");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "yellow", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("green");
            setColor("green");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "green", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("blue");
            setColor("blue");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "blue", fontSize: "50px" }} />
        </button>
        <button
          onClick={() => {
            if (!editor) return;
            editor.tool = new Pencil("purple");
            setColor("purple");
          }}
          style={{
            background: "RGB(200,200,200)",
            borderRadius: "10px",
            border: "5px solid black",
          }}
        >
          <Square sx={{ color: "purple", fontSize: "50px" }} />
        </button>
      </div>
      <div
        style={{
          borderRadius: "10px",
          border: "5px solid black",
          display: "inline-block",
          minWidth: "80vh",
          height: "80vh",
        }}
      >
        <canvas ref={editorRef} />
      </div>
    </div>
  );
}
