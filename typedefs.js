export const typeDefs = `
    """
    Authentication payload returned after a successful login.
    Conatains JWT token and related metadata.
    """
    type LoginResponse {
        "The username used for login"
        username: String!
        "The access token generated for the authenticated user"
        access_token: String!
        "The type of authentication token (typically 'Bearer '"
        token_type: String!
        "Time remaining until the access token expires"
        expires_in: String!
    }

    """
    Represents a user record stored in the system
    """
    type User {
        "Unique identifier for the user"
        id: ID!
        "The user's name"
        name: String!   
    }

    """
    Represents a todo item stored in the database.
    """
    type TodoItem {
        "unique identifier of todo item"
        id: ID!
        "Title of task"
        title: String!
        "Description of the task"
        description: String
        "Current state of the task"
        state: String!
        "Due date of the task"
        dueDate: String!
        "Date when the task was created"
        createdAt: String!
        "Date when the task was last updated"
        updatedAt: String! 
    }

    """
    Root query type defining the available read operations
    """
    type Query {
        """
        Retrieve all users records from the database.
        Returns a list of users
        """ 
        getAllUsers: [User!]!
        """
        Retrieve a specific use by their ID

        Arguments:
        - 'id': the unique identifier of the user.
        """
        getUserById(id: ID!): User!

        """
        Retrieve all todo items from the database
        """
        getAllTodoItems: [TodoItem!]!

        """
        Retrieve a specific todo item by its ID.
        """
        getTodoItemById(id: ID!): TodoItem
    }

    """
    Root mutation type defining operations that modify data.
    """
    type Mutation {
        """
        Authenticate a user and return an access token

        Arguments:
        - username: The username of the user
        - password: The user's password

        Returns a LoginResponse containning the authentication token and related metadata
        """
        login(username: String!, password: String!): LoginResponse!

        """
        Add a new user to the database

        Arguments:
        - name: the name of the person

        Returns the newly created User object.
        """
        addUser(name: String!): User!

        """
        Add a new todo item to the database

        Arguments:
        - title: The task title
        - description: Optional task description
        - state: optional task state
        - dueDate: optional due date

        Returns the newly created TodoItem object
        """
        addTodoItem(
            title: String!
            description: String
            state: String
            dueDate: String
        ): TodoItem!

        """
        Update an existing todo item

        Arguments:
        - id: The unique identifier of todo item
        - title: The new task title (optional)
        - description: The new task description (optional)
        - state: The new task state (optional)
        - dueDate: The new due date (optional)

        Only the provided fields will be updated
        returns the updated TodoItem object
        """

        updateTodoItem(
            id: ID!
            title: String
            description: String
            state: String
            dueDate: String
        ): TodoItem!

        """
        Delete a todo item from the database

        Argument:
        - id: The unique identifier of the todo item

        Returns true id the deletion was successful
        """
        deleteTodoItem(id: ID!): Boolean!
    }

`