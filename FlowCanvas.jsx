import React, { useState } from "react";
import FlowCanvas from "./components/FlowCanvas";
import Toolbar from "./components/Toolbar";
import Legend from "./components/Legend";
import { parseToFlow } from "./logic/parser";
import { applyLayout } from "./logic/layout";
import { nodeTypes } from "./components/NodeTypes";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [input, setInput] = useState(`START
PROCESS: Interview
DECISION: Credible?
YES: Grant Protection
NO: Refusal
END`);

  const generate = () => {
    try {
      let res = parseToFlow(input);
      res.nodes = applyLayout(res.nodes, res.edges);
      setNodes(res.nodes);
      setEdges(res.edges);
    } catch (e) {
      alert(e.message);
    }
  };

  const exportPDF = async () => {
    const canvas = await html2canvas(document.querySelector('.react-flow'));
    const img = canvas.toDataURL('image/png');

    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    pdf.text("IPA Process Flow", 10, 10);
    pdf.addImage(img, 'PNG', 10, 20, 190, 0);
    pdf.text("Legend: Circle=Start/End, Box=Process, Diamond=Decision", 10, 285);

    pdf.save('ipa-flow.pdf');
  };

  return (
    <div style={{ height: '100vh' }}>
      <Toolbar input={input} setInput={setInput} generate={generate} exportPDF={exportPDF}/>
      <Legend />
      <FlowCanvas nodes={nodes} edges={edges} nodeTypes={nodeTypes} />
    </div>
  );
}