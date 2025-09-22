import { useState } from 'react';

function TicketModal({ ticket, onClose }) {
  const [subTasks, setSubTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const addSubTask = () => {
    if (newTask.trim() === '') return;
    setSubTasks([...subTasks, newTask]);
    setNewTask('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-3/4 max-h-[80vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Ticket Details</h2>

      
        <div className="grid grid-cols-2 gap-4 bg-gray-100 p-4 rounded mb-4">
          {Object.entries(ticket).map(([key, value]) => (
            <div key={key}>
              <span className="font-semibold capitalize">{key}: </span>
              <span>
                {typeof value === 'object'
                  ? JSON.stringify(value)
                  : value.toString()}
              </span>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <h3 className="font-semibold mb-2">Sub-Tasks</h3>
          <ul className="list-disc pl-5 mb-2">
            {subTasks.map((task, idx) => (
              <li key={idx}>{task}</li>
            ))}
          </ul>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="New sub-task"
              className="border px-3 py-2 rounded w-full"
            />
            <button
              onClick={addSubTask}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>
        </div>

        <button
          onClick={onClose}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default TicketModal;
