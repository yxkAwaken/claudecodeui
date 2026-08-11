const UNNAMED_WORKFLOW_RUN = 'Unnamed workflow run';

export function formatWorkflowRunLabel(value) {
  if (typeof value !== 'string') {
    return UNNAMED_WORKFLOW_RUN;
  }

  return value.trim() || UNNAMED_WORKFLOW_RUN;
}
