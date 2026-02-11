from pydantic import BaseModel
from typing import List, Optional

class Component(BaseModel):
    id: str
    name: str
    type: str
    trust_boundary: Optional[str]

class DataFlow(BaseModel):
    source: str
    target: str
    protocol: Optional[str]
    data_type: Optional[str]

class ArchitectureModel(BaseModel):
    components: List[Component]
    data_flows: List[DataFlow]

class Threat(BaseModel):
    stride: str
    component: str
    description: str
    mitigation: str

class ThreatModel(BaseModel):
    threats: List[Threat]
