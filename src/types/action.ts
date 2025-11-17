import {
  ContributionSelect,
  ContributionEdit,
  ContributionEditDismiss,
  ContributionEditSuccess,
  ContributionCancel,
} from './action/contributions';

export enum Actions {
  APP_EDIT = 'APP_EDIT',
  CONTRIBUTIONEDIT_DISMISS = 'CONTRIBUTIONEDIT_DISMISS',
  CONTRIBUTIONEDIT_SUCCESS = 'CONTRIBUTIONEDIT_SUCCESS',
  CONTRIBUTION_SELECT = 'CONTRIBUTION_SELECT',
  CONTRIBUTION_CANCELLED = 'CONTRIBUTION_CANCELLED',
}

export type Action = ContributionEdit
  | ContributionEditDismiss
  | ContributionSelect
  | ContributionEditSuccess
  | ContributionCancel
  ;
