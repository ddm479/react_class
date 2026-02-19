import React from "react";
import Notification from "./Notification";
import { reservedNotifications } from "./reservedNotifications.js";

var timer;
class NotificationList extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notifications: [],
        };
    }

    componentDidMount() {
        const { notifications } = this.state;
        timer = setInterval(() => {
            if (notifications.length < reservedNotifications.length) {
                const index = notifications.length;
                notifications.push(reservedNotifications[index]); // 배열에 담는듯?
                this.setState({
                    notifications: notifications,
                });
            } else {
                this.setState({ notifications: [], });
                clearInterval(timer);
            }
        }, 1500);
    }
    componentWillUnmount() {
        if (timer) { clearInterval(timer); }
    }
    
    render() {
        return (
            <div>
                {this.state.notifications.map((notification) => {
                    return (
                        <Notification
                            key={notification.id}
                            id={notification.id}
                            message={notification.message}
                        />
                    );
                })}
            </div>
        );
    } // 1 개씩 notification에 담아서 Notifiaction으로 props값으로 전달
}
export default NotificationList;
