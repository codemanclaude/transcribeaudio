import { RELATIONSHIP_STAGES, type RelationshipStage } from "@/lib/types";

export function isRelationshipStage(value: string): value is RelationshipStage {
  return (RELATIONSHIP_STAGES as readonly string[]).includes(value);
}
