import { Action, Actions } from '../types/action';
import { Contribution, Status } from '../types/contribution';

const selectedContribution = (state: Nullable<Contribution> = null, action: Action) => {
  switch(action.type) {
    case Actions.CONTRIBUTION_SELECT: {
      return action.contribution ?? null;
    }

    case Actions.CONTRIBUTIONEDIT_SUCCESS: {
      const updated: Contribution = action.payload;
      if (!updated || !state) return state;
      if (state.uuid !== updated.uuid) return state;
      return updated;
    }

    case Actions.CONTRIBUTION_CANCELLED: {
      const { uuid } = action;
      if (!uuid || !state) return state;
      if (state.uuid !== uuid) return state;
      return {
        ...state,
        status: Status.Cancelled,
      };
    }

    default:
      return state;
  }
};

export default selectedContribution;
