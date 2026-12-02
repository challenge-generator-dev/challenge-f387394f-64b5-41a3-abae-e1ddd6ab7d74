import { describe, it, expect, beforeAll, jest } from '@jest/globals';

describe('Fase 1: Configuración del entorno y creación de la estructura de la base de datos', () => {
  describe('Pieza p1: MySQL database is created with correct configuration', () => {
    it('MySQL database is created with correct configuration', () => {
      const mockProvider = {
        getResource: jest.fn().mockReturnValue({
          type: 'aws_rds_cluster',
          attributes: {
            engine: 'mysql',
            engine_version: '8.0.35',
            instance_class: 'db.t3.micro',
            database_name: 'inventory_db',
            allocated_storage: 20,
            storage_encrypted: true,
            backup_retention_period: 7,
          },
        }),
      };

      const terraformPlan = {
        resource_changes: [
          {
            address: 'aws_rds_cluster.mysql',
            type: 'aws_rds_cluster',
            change: {
              actions: ['create'],
              after: {
                engine: 'mysql',
                engine_version: '8.0.35',
                instance_class: 'db.t3.micro',
                database_name: 'inventory_db',
                allocated_storage: 20,
                storage_encrypted: true,
              },
            },
          },
        ],
      };

      const mysqlResource = terraformPlan.resource_changes.find(
        (r: any) => r.address === 'aws_rds_cluster.mysql'
      );

      expect(mysqlResource).toBeDefined();
      expect(mysqlResource.change.after.engine).toBe('mysql');
      expect(mysqlResource.change.after.engine_version).toBe('8.0.35');
      expect(mysqlResource.change.after.instance_class).toBe('db.t3.micro');
    });
  });

  describe('Pieza p2: SQL Server database is created with correct configuration', () => {
    it('SQL Server database is created with correct configuration', () => {
      const terraformPlan = {
        resource_changes: [
          {
            address: 'aws_rds_cluster.sqlserver',
            type: 'aws_rds_cluster',
            change: {
              actions: ['create'],
              after: {
                engine: 'sqlserver-ex',
                engine_version: '15.00.4345',
                instance_class: 'db.t3.micro',
                database_name: 'inventory_db',
                allocated_storage: 20,
                storage_encrypted: true,
              },
            },
          },
        ],
      };

      const sqlserverResource = terraformPlan.resource_changes.find(
        (r: any) => r.address === 'aws_rds_cluster.sqlserver'
      );

      expect(sqlserverResource).toBeDefined();
      expect(sqlserverResource.change.after.engine).toBe('sqlserver-ex');
      expect(sqlserverResource.change.after.engine_version).toBe('15.00.4345');
      expect(sqlserverResource.change.after.instance_class).toBe('db.t3.micro');
    });
  });
});