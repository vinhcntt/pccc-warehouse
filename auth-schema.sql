IF OBJECT_ID('dbo.AppUsers', 'U') IS NULL
BEGIN
  CREATE TABLE dbo.AppUsers (
    UserId INT IDENTITY(1,1) PRIMARY KEY,
    Username NVARCHAR(100) NOT NULL UNIQUE,
    DisplayName NVARCHAR(150) NULL,
    PasswordHash NVARCHAR(255) NOT NULL,
    Role NVARCHAR(20) NOT NULL,
    AreaIndex INT NOT NULL CONSTRAINT DF_AppUsers_AreaIndex DEFAULT 0,
    Floor NVARCHAR(10) NOT NULL CONSTRAINT DF_AppUsers_Floor DEFAULT '3',
    IsActive BIT NOT NULL CONSTRAINT DF_AppUsers_IsActive DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL CONSTRAINT DF_AppUsers_CreatedAt DEFAULT SYSUTCDATETIME()
  );
END;

IF NOT EXISTS (SELECT 1 FROM dbo.AppUsers WHERE Username = 'admin')
BEGIN
  INSERT INTO dbo.AppUsers (Username, DisplayName, PasswordHash, Role, AreaIndex, Floor, IsActive)
  VALUES
    ('admin', 'ADMIN', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'admin', 0, '3', 1);
END;

IF NOT EXISTS (SELECT 1 FROM dbo.AppUsers WHERE Username = 'user_ito')
BEGIN
  INSERT INTO dbo.AppUsers (Username, DisplayName, PasswordHash, Role, AreaIndex, Floor, IsActive)
  VALUES
    ('user_ito', 'USER', 'e606e38b0d8c19b24cf0ee3808183162ea7cd63ff7912dbb22b5e803286b4446', 'user', 0, '3', 1);
END;