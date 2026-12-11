import {pool} from './mariadb.js'
import {v4 as uuidv4} from 'uuid'

export const getAllTodoItems = async () => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT id, title, description, state, dueDate, createdAt, updatedAt FROM todoitems' 
        )
        return rows.length > 0 ? rows : null  // returns results if not null
    } catch(error){
        console.error('Database error:', error)
        throw error
    } finally{
        if(conn) conn.release()
    }
}

export const getTodoItemById = async (id) => { //otherwise the same as above but reguires id parameter
    let conn

    try{
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT id, title, description, state, dueDate, createdAt, updatedAt FROM todoitems WHERE id = ?', [id]//gives sql id
        )

        return rows.length > 0 ? rows[0] : null
    } catch(error){
        console.error('Database error:', error)
        throw error
    } finally{
        if(conn) conn.release()
    }
}

export const addTodoItem = async (newTodoItem) => {
    let conn

    try{
        conn = await pool.getConnection()

        const newId = uuidv4()

        const NewTodoItemData = {
            id: newId,
            title: newTodoItem.title,
            description: newTodoItem.description || null,
            state: newTodoItem.state || 'todo',
            dueDate: newTodoItem.dueDate || null
        }

        const result = await conn.query(
            `INSERT INTO todoitems (id, title, description, state, dueDate, createdAt, updatedAt) VALUES (?, ? , ? , ?, ?, NOW(), NOW())`,
            [
                NewTodoItemData.id,
                NewTodoItemData.title,
                NewTodoItemData.description,
                NewTodoItemData.state,
                NewTodoItemData.dueDate
            ]
        )

        if(result.affectedRows !== 1){
            throw new Error('Todo item insertion failed')
        }
        await conn.commit()

        return NewTodoItemData
    } catch(error){
        console.error('Database error:', error)
        throw error
    } finally{
        if(conn) conn.release()
    }
}

export const updateTodoItem = async (id, updatedTodoItem) => {
    let conn

    try {
        conn = await pool.getConnection()

        const fields = []
        const values = []

        if(updatedTodoItem.title !== undefined){
            fields.push('title = ?')
            values.push(updatedTodoItem.title)
        }

        if(updatedTodoItem.description !== undefined){
            fields.push('description = ?')
            values.push(updatedTodoItem.description)
        }

        if(updatedTodoItem.state !== undefined){
            fields.push('state = ?')
            values.push(updatedTodoItem.state)
        }

        if(updatedTodoItem.dueDate !== undefined){
            fields.push('dueDate = ?')
            values.push(updatedTodoItem.dueDate)
        }

        if(fields.length === 0){
            throw new Error('No fields provided for update')
        }

        fields.push('updatedAt = NOW()')
        values.push(id)

        const result = await conn.query(
            `UPDATE todoitems
            SET ${fields.join(', ')} WHERE id = ?`, values
        )

        if(result.affectedRows !== 1){
            throw new Error('Todo item update failed')
        }

        await conn.commit()

        return await getTodoItemById(id)
    }catch(error){
        console.error('Database error:', error)
        throw error
    }finally{
        if(conn) conn.release()
    }
}

export const deleteTodoItem = async (id) => {
    let conn

    try{
        conn = await pool.getConnection()

        const result = await conn.query(
            'DELETE FROM todoitems WHERE id = ?', [id]
        )

        if(result.affectedRows !== 1){ //checks if any rows were affected by query
            throw new Error('Todo item deletion failed')
        }

        await conn.commit()

        return true
    }catch(error){
        console.error('Database error:', error)
        throw error
    }finally{
        if(conn) conn.release()
    }
}