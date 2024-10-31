/* eslint-disable react/react-in-jsx-scope */
import ReactReadMoreReadLess from 'react-read-more-read-less'

class myComponent extends Component {
  render() {
    return (
      <ReactReadMoreReadLess
        charLimit={200}
        readMoreText={'Read more ▼'}
        readLessText={'Read less ▲'}
      >
        {myLongText}
      </ReactReadMoreReadLess>
    )
  }
}
