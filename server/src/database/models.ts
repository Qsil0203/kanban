import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  NonAttribute,
} from 'sequelize';
import { sequelize } from './sequelize';
import type { ProjectStatus } from '../types/project';

export class UserModel extends Model<InferAttributes<UserModel>,InferCreationAttributes<UserModel>> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare avatarUrl: string;
}

UserModel.init(
  {
    id: { 
        type: DataTypes.INTEGER, 
        autoIncrement: true, 
        primaryKey: true 
    },
    name: { 
        type: DataTypes.STRING,
        allowNull: false 
    },
    avatarUrl: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
  },
  { sequelize, tableName: 'users', timestamps: false }
);

export class TaskModel extends Model <InferAttributes<TaskModel>, InferCreationAttributes<TaskModel>> {
    declare id: CreationOptional<number>
    declare title: string
    declare projectId: number
}

TaskModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        projectId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {sequelize, tableName: "tasks", timestamps: false}
)

export class ProjectModel extends Model <InferAttributes<ProjectModel>, InferCreationAttributes<ProjectModel>> {
    declare id: CreationOptional<number>
    declare title: string
    declare description: string
    declare status: ProjectStatus
    declare start: Date
    declare end: Date
    declare users: NonAttribute<UserModel[]>
    declare tasks: NonAttribute<TaskModel[]>
}

ProjectModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('planning', 'in-progress', 'completed', 'on-hold'),
            allowNull: false,
            defaultValue: 'planning'
        },
        start: {
            type: DataTypes.DATE,
            allowNull: false
        },
        end: {
            type: DataTypes.DATE,
            allowNull: false
        }
    },
    { sequelize, tableName: 'projects', timestamps: false }
)

ProjectModel.hasMany(TaskModel, { foreignKey: 'projectId', as: 'tasks' });
TaskModel.belongsTo(ProjectModel, { foreignKey: 'projectId' });

ProjectModel.belongsToMany(UserModel, {
  through: 'project_users',
  foreignKey: 'projectId',
  otherKey: 'userId',
  as: 'users',
  timestamps: false,
});
UserModel.belongsToMany(ProjectModel, {
  through: 'project_users',
  foreignKey: 'userId',
  otherKey: 'projectId',
  as: 'projects',
  timestamps: false,
});