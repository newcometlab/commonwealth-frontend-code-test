import { Actions } from './types/action';
import { Dispatch } from 'redux';

export const cancelContribution = (uuid: string) => {
  return async (dispatch: Dispatch) => {
    try {
      const res = await fetch(`/contributions/${uuid}`, {
        method: 'DELETE',
      });
      // treat 404 as success for this assessment
      if (!res.ok && res.status !== 404) {
        throw new Error(`Failed to cancel contribution: ${res.status}`);
      }
    } catch (e) {
      // console.error(`Error cancelling contribution: `, e);
    } finally {
      dispatch({ type: Actions.CONTRIBUTION_CANCELLED, uuid });
    }
  };
};

export const edit = () => ({
  type: Actions.APP_EDIT,
});
