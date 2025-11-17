import { Contributions, Contribution, Status } from '../types/contribution';
import { Action, Actions } from '../types/action';

const contributions = (state: Contributions = {}, action: Action) => {
  switch (action.type) {
    case Actions.CONTRIBUTIONEDIT_SUCCESS: {
      const updated: Contribution = action.payload;
      if (!updated || !updated.uuid) return state;
      return {
        ...state,
        [updated.uuid]: updated,
      };
    }

    case Actions.CONTRIBUTION_CANCELLED: {
      const { uuid } = action;
      if (!uuid || !state[uuid]) return state;
      const existing = state[uuid];
      return {
        ...state,
        [uuid]: {
          ...existing,
          status: Status.Cancelled,
        },
      };
    }

    default:
      return state;
  }
};

export default contributions;
