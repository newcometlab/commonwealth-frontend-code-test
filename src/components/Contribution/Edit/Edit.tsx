import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Formik, Form } from 'formik';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { isVisible } from '../../../selectors/dialogs';
import { Dialogs } from '../../../types/dialog';
import { State } from '../../../types/store';
import Tfsa from '../../Tfsa/Tfsa';
import Rrsp from '../../Rrsp/Rrsp';
import { dismiss, submitEdit } from './Edit.actions';
import classes from './Edit.module.scss';
import { getSelected } from '../../../selectors/contributions';
import { Contribution } from '../../../types/contribution';

const ContributionEdit: React.FC = () => {
  const visible = useSelector<State, boolean>(state => isVisible(state, Dialogs.contributionEdit));
  const dispatch = useDispatch<any>();
  const close = () => dispatch(dismiss());
  const selected = useSelector<State, Contribution | null>(getSelected);

  const handleSubmit = async (values: any) => {
    if (!selected) {
      dispatch(dismiss());
      return;
    }
    const rrsp = Number(values.rrsp) || 0;
    const tfsa = Number(values.tfsa) || 0;
    const total = rrsp + tfsa;
    const updated: Contribution = {
      ...selected,
      rrsp,
      tfsa,
      total,
    };

    dispatch(submitEdit(updated));
  };

  return (
    <Dialog open={!!visible} onClose={close}>
      <DialogTitle>Edit Contribution</DialogTitle>
      <Formik
        enableReinitialize
        initialValues={{
          rrsp: selected?.rrsp ?? '',
          tfsa: selected?.tfsa ?? '',
        }}
        onSubmit={handleSubmit}
      >
        {() => (
          <Form>
            <DialogContent classes={classes}>
              <Rrsp />
              <Tfsa />
            </DialogContent>
            <DialogActions>
              <Button onClick={close}>Cancel</Button>
              <Button type="submit">Accept</Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default ContributionEdit;
