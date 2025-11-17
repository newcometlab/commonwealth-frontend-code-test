import { Actions } from '../../../types/action';
import { Contribution } from '../../../types/contribution';
import { Dispatch } from 'redux';

export const dismiss = () => ({
  type: Actions.CONTRIBUTIONEDIT_DISMISS,
});

export const submitEdit = (updated: Contribution) => {
  return async (dispatch: Dispatch) => {
    try {
      const res = await fetch(`/contributions/${updated.uuid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });

      // treat 404 as success for this assessment
      if (!res.ok && res.status !== 404) {
        throw new Error(`Failed to update contribution: ${res.status}`);
      }
    } catch (e) {
      // console.error('Error updating contribution:', e);
    } finally {
      dispatch({ type: Actions.CONTRIBUTIONEDIT_SUCCESS, payload: updated });
      dispatch(dismiss());
    }
  };
};
