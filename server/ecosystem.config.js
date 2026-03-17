module.exports = {
  apps: [
    {
      name: 'shoppinglist-server',
      script: 'src/index.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '200M',
      env: {
        NODE_ENV: 'production',
      },
      env_development: {
        NODE_ENV: 'development'
      }
    }
  ]
};
