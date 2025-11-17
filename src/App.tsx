import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Contributions from './components/Contributions/Contributions';
import ContributionEdit from './components/Contribution/Edit/Edit';
import { getSelected } from './selectors/contributions';
import { edit, cancelContribution } from './App.actions';
import { Status } from './types/contribution';

const App: React.FC = () => {
  const selected = useSelector(getSelected);
  const dispatch = useDispatch<any>();

  function handleCancel() {
    if (!selected) return;
    const ok = window.confirm('Are you sure you want to cancel this contribution?');
    if (!ok) return;
    dispatch(cancelContribution(selected.uuid));
  }

  return (
    <>
      <Card elevation={0}>
        <CardHeader title="My Contributions" />
        <CardContent>
          <Contributions />
        </CardContent>
        <CardActions>
          <Button disabled={!selected || selected.status !== Status.Pending} onClick={() => dispatch(edit())}>Edit</Button>
          <Button
            disabled={!selected || selected.status !== Status.Pending}
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </CardActions>
      </Card>
      <ContributionEdit />
    </>
  );
}

export default App;
