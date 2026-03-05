"use client";

import { useActionState, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Nav } from "react-bootstrap";
import { BsUpload } from "react-icons/bs";

import { analyzeFileAction } from "@/features/system-analyzer/actions/analyze";
import type { ActionState, AnalysisStructure } from "@/features/system-analyzer/types";
import AnalysisResultDisplay from "@/features/system-analyzer/components/AnalysisResultDisplay";
import { useJsonStorage } from "@/lib/useJsonStorage";
import AnalyzeForm from "@/components/AnalyzeForm";
import PrintButton from "@/components/Printbutton";

const JsonFileList = dynamic(() => import("@/components/JsonFileList"), {
  ssr: false,
});

const initialState: ActionState = {
  success: false,
  message: "",
  data: null,
};

export default function AnalysisPage() {
  const [state, formAction, isPending] = useActionState(
    analyzeFileAction,
    initialState,
  );

  const [showNewAnalysis, setShowNewAnalysis] = useState(false);
  const [selectedData, setSelectedData] = useState<AnalysisStructure | null>(null);

  const { files, addFile, removeFile, getFileContent, downloadFile, clearAll } =
    useJsonStorage();

  useEffect(() => {
    if (!isPending && state !== initialState) {
      if (state.success) {
        const fileName = state.data?.fileName || "analise-stride";
        const nameWithoutExt = fileName.substring(0, fileName.lastIndexOf("."));
        addFile(nameWithoutExt, state.data);
      }
    }
  }, [isPending, state, addFile]);

  const handleNewAnalysis = () => {
    setShowNewAnalysis(true);
    setSelectedData(null);
  };

  const displayedData = selectedData ?? (state.success ? (state.data ?? null) : null);
  const shouldShowForm = isPending || showNewAnalysis || !displayedData;

  const isAnalysisStructure = (
    value: unknown,
  ): value is AnalysisStructure => {
    return typeof value === "object" && value !== null;
  };

  const handleOnShow = (id: string) => {
    const content = getFileContent(id);
    if (isAnalysisStructure(content)) {
      setSelectedData(content);
      setShowNewAnalysis(false);
    }
  };

  return (
    <Container className="mt-2" fluid>
      <Row>
        <Col>
          <Row className="justify-content-md-center">
            {shouldShowForm ? (
              <Col md={6}>
                <h1 className="h2 text-center">Análise de ameaças</h1>
                <p className="text-muted text-center">
                  Análise de ameaças utilizando a metodologia STRIDE.
                </p>
                <AnalyzeForm
                  formAction={formAction}
                  isPending={isPending}
                  state={state}
                  onSubmit={() => setShowNewAnalysis(false)}
                />
              </Col>
            ) : (
              <Col>
                <Nav className="justify-content-end">
                  <Nav.Item>
                    <Nav.Link eventKey="link-1">
                      <Button
                        variant="outline-primary"
                        onClick={handleNewAnalysis}
                      >
                        <BsUpload /> Nova análise
                      </Button>
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="link-2">
                      <PrintButton
                        contentIds={[
                          "file-info",
                          "analysis-result",
                          "components-header",
                          "components-body",
                          "assets-header",
                          "assets-body",
                          "data-flows-header",
                          "data-flows-body",
                          "trust-boundaries-header",
                          "trust-boundaries-body",
                        ]}
                      />
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Col>
            )}
          </Row>
          <Row>
            <Col>
              {displayedData && (
                <AnalysisResultDisplay data={displayedData} />
              )}
            </Col>
          </Row>
        </Col>
        <Col md={3}>
          <h2 className="h3">Arquivos</h2>
          <JsonFileList
            files={files}
            onShow={handleOnShow}
            onDownload={downloadFile}
            onRemove={removeFile}
            onClearAll={clearAll}
          />
        </Col>
      </Row>
    </Container>
  );
}
