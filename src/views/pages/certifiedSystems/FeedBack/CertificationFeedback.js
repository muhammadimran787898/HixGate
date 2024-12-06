import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import ReplyForm from './ReplyForm'
import Comment from './Comment'

const CertificationFeedback = () => {
  const [comments, setComments] = useState([])

  const handleAddComment = (message) => {
    const newComment = {
      id: `${Date.now()}${Math.floor(Math.random() * 1000)}`,
      name: 'Administrator',
      message,
      timestamp: new Date(),
      isOnline: true,
      replies: [],
    }
    setComments([...comments, newComment])
  }

  const handleAddReply = (commentId, message) => {
    setComments(
      comments.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              replies: [
                ...comment.replies,
                {
                  id: `${Date.now()}${Math.floor(Math.random() * 1000)}`,
                  name: 'Administrator',
                  message,
                  timestamp: new Date(),
                  isOnline: true,
                },
              ],
            }
          : comment,
      ),
    )
  }

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold text-gray-800">Feedback</h3>
      <p className="text-gray-600">
        Review and respond to administrator comments on your submission.
      </p>

      <div className="mt-4">
        <ReplyForm onSend={handleAddComment} placeholder="Send a message" />
      </div>

      <div className="mt-8">
        <h4 className="text-lg font-semibold text-gray-800">Comments</h4>
        <div className="mt-4 space-y-6">
          {comments.length === 0 ? (
            <p className="text-gray-500">No comments yet. Be the first to comment!</p>
          ) : (
            comments.map((comment) => (
              <Comment key={comment.id} comment={comment} onReply={handleAddReply} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default CertificationFeedback
