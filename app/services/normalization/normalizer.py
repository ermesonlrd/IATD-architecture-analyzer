from app.schemas import ArchitectureModel

def normalize_architecture(raw: dict) -> ArchitectureModel:
    return ArchitectureModel(**raw)
