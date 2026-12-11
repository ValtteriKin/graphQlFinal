import { getAllUsers, getUserById, addUser } from './databases/usersdb.js'
import { getAllTodoItems, getTodoItemById, addTodoItem, updateTodoItem, deleteTodoItem } from './databases/todosdb.js'
import { login } from './services/authServices.js'

export const resolvers = {
    Query: {
        getAllUsers: (parent, args, context) => {
            if(!context.user) {
                throw new Error('Not authenticated')
            }
            return getAllUsers()
        },
        getUserById: (_, args) => getUserById(args.id),

        getAllTodoItems: () => getAllTodoItems(),
        getTodoItemById: (_, args) => getTodoItemById(args.id)
    },
    Mutation: {
        login: (_, { username, password }) => login(username, password),
        addUser: (_, args) => addUser(args),

        addTodoItem: (_m, args) => addTodoItem(args),
        updateTodoItem: (_, args) => {
            const {id, ...updatedTodoItem} = args //separates id from updated fields. updatedTodoItem contains only given fields
            return updateTodoItem(id, updatedTodoItem)
        },
        deleteTodoItem: (_, args) => deleteTodoItem(args.id)
    }
}