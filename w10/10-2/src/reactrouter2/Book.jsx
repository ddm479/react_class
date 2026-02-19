import { useParams } from 'react-router-dom';
import './SecondRouter.css';
function Book() {
    const { id } = useParams();
    return (
        <div>
            <h1>
                Book {id}
            </h1>
            <h1>
                useParams를 이용해서 파라미터 값을 사용할 수 있다. BookRoutes에 있는 :id에서 :뒤에 있는 id 값으로 통일 시켜야 파라미터 값을 가져올 수 있다.
            </h1>
        </div>

    )
}
export default Book;