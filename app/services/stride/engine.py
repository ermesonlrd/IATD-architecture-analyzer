from app.schemas import ArchitectureModel, Threat, ThreatModel

STRIDE_MAP = {
    "API": ["Spoofing", "Tampering", "Repudiation", "Information Disclosure", "DoS", "Elevation of Privilege"],
    "DB": ["Tampering", "Information Disclosure", "DoS"],
    "UI": ["Spoofing", "Information Disclosure"],
    "External": ["Spoofing", "Repudiation"]
}

def analyze_stride(architecture: ArchitectureModel) -> ThreatModel:
    threats = []

    for component in architecture.components:
        for stride in STRIDE_MAP.get(component.type, []):
            threats.append(
                Threat(
                    stride=stride,
                    component=component.name,
                    description=f"Ameaça potencial de {stride} no componente {component.name}",
                    mitigation="Aplicar controles de segurança apropriados"
                )
            )

    return ThreatModel(threats=threats)
