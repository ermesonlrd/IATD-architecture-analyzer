"use client";

import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Stack from "react-bootstrap/Stack";
import { SystemAssetStructure } from "@/features/system-analyzer/types";

interface SystemAssetProps {
  asset: SystemAssetStructure;
}

export default function SystemAsset({ asset }: SystemAssetProps) {
  // 2. Função auxiliar para definir a cor do Badge baseado na sensibilidade
  const getSensitivityVariant = (level: string) => {
    switch (level?.toLowerCase()) {
      case "high":
        return "danger"; // Vermelho para alta sensibilidade
      case "medium":
        return "warning"; // Amarelo para média
      case "low":
        return "success"; // Verde para baixa
      default:
        return "secondary"; // Cinza para desconhecido
    }
  };

  return (
    <Card
      className="h-100 mb-3 border-start border-4 shadow-sm"
      style={{
        borderColor: `var(--bs-${getSensitivityVariant(asset.sensitivity)})`,
      }}
    >
      <Card.Body>
        <Stack
          direction="horizontal"
          gap={3}
          className="mb-2 align-items-start"
        >
          {/* Título do Ativo */}
          <div className="me-auto">
            <h6 className="fw-bold mb-0">{asset.name}</h6>
            <small
              className="text-muted font-monospace"
              style={{ fontSize: "0.75rem" }}
            >
              ID: {asset.id}
            </small>
          </div>

          {/* Badge de Sensibilidade */}
          <Badge
            bg={getSensitivityVariant(asset.sensitivity)}
            className="text-uppercase"
          >
            {asset.sensitivity}
          </Badge>
        </Stack>

        {/* Descrição */}
        <Card.Text className="text-secondary small mt-2">
          {asset.description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
