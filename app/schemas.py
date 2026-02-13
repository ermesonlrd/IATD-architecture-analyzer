from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel
from typing import List, Optional

class Component(BaseModel):
    id: str
    name: str
    type: str
    description: Optional[str]
    assets: List[str]
    trust_level: Optional[str]

    model_config = ConfigDict(
        # Gera aliases CamelCase automaticamente (ex: trustBoundaries)
        alias_generator=to_camel, 
        # Permite que você instancie a classe usando snake_case OU camelCase
        populate_by_name=True,  
    )

class Asset(BaseModel):
    id: str
    name: str
    description: Optional[str]
    sensitivity: Optional[str]

class DataFlow(BaseModel):
    id: str
    source: str
    destination: str
    description: Optional[str]
    data_classification: Optional[str]

    model_config = ConfigDict(
        alias_generator=to_camel,        
        populate_by_name=True,
    )

class TrustBoundary(BaseModel):
    id: str
    name: str
    description: Optional[str]
    components: List[str]

class ArchitectureModel(BaseModel):
    components: List[Component]
    assets: List[Asset]
    data_flows: List[DataFlow]
    trust_boundaries: List[TrustBoundary]
    
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,  
    )
