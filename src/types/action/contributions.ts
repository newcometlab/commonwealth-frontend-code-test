import { Actions } from '../action';
import { WithContribution } from '../contribution';
import { Contribution } from '../contribution';

export interface ContributionSelect extends WithContribution {
  type: Actions.CONTRIBUTION_SELECT;
}

export interface ContributionEdit {
  type: Actions.APP_EDIT;
}

export interface ContributionEditDismiss {
  type: Actions.CONTRIBUTIONEDIT_DISMISS;
}

export interface ContributionEditSuccess {
  type: Actions.CONTRIBUTIONEDIT_SUCCESS;
  payload: Contribution;
}

export interface ContributionCancel {
  type: Actions.CONTRIBUTION_CANCELLED;
  uuid: string;
}
