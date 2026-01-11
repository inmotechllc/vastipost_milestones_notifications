import './framer/styles.css'

import GameBarFramerComponent from './framer/game-bar'
import NotificationBarFramerComponent from './framer/notification-bar'
import MilestonesFramerComponent from './framer/milestones'
import NotificationsFramerComponent from './framer/notifications'

export default function App() {
  return (
    <div className='flex flex-col items-center gap-3 bg-[rgb(249,_250,_251)]'>
      <GameBarFramerComponent.Responsive />
          <NotificationBarFramerComponent.Responsive />
          <MilestonesFramerComponent.Responsive />
          <NotificationsFramerComponent.Responsive />
    </div>
  );
};