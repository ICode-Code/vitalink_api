
export const ClientSchema = {
    Client: {
        table:                  'client',
        id:                     'client_id',
        social_id:              'client_social_id',
        social_provider:        'client_social_provider',
        avatar:                 'client_avatar',
        name:                   'client_name',
        phone:                  'client_phone',
        email:                  'client_email',
        is_golden:              'client_is_golden',
        creation:               'client_creation',
        update:                 'client_update'
    },
    Credentials: {
        table:                  'credentials',
        id:                     'credentials_id',
        client_id:              'credentials_client_id',
        key:                    'credentials_key'
    },
    ClientSessions: {
        table:                  'client_sessions',
        sessions_id:            'client_sessions_id',
        sessions_client_id:     'client_sessions_client_id',
        sesssions_last_login:   'client_sessions_last_login',
        sessions_count:         'client_sessions_count',
    }
}