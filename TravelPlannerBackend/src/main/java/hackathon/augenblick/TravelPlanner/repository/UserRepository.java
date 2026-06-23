package hackathon.augenblick.TravelPlanner.repository;

import hackathon.augenblick.TravelPlanner.mapper.UserRowMapper;
import hackathon.augenblick.TravelPlanner.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepository {
    @Autowired
    JdbcTemplate jdbcTemplate;

    public User findByEmail(String email) {
        String query = "SELECT id,name,email,phone,password,active_yn from users WHERE email=?";
        User user;
        try {
            user = jdbcTemplate.queryForObject(query,
                    (rs, rownum) -> {
                        User u = new User();
                        u.setId(rs.getLong("id"));
                        u.setName(rs.getString("name"));
                        u.setEmail(rs.getString("email"));
//                        u.setUsername(rs.getString("username"));
                        u.setPhone(rs.getString("phone"));
                        u.setPassword(rs.getString("password"));
                        u.setActiveYn(rs.getBoolean("active_yn"));
                        return u;


                    }, email);
        } catch (EmptyResultDataAccessException e) {
            return null;
            //we return null in case we don't find any row with given username or email

        }
        return user;
    }
    public User findById(int id) {
        String query = "SELECT id,name,email,phone,password,active_yn from users WHERE id=?";
        User user;
        try {
            user = jdbcTemplate.queryForObject(query,
                    (rs, rownum) -> {
                        User u = new User();
                        u.setId(rs.getLong("id"));
                        u.setName(rs.getString("name"));
                        u.setEmail(rs.getString("email"));
//                        u.setUsername(rs.getString("username"));
                        u.setPhone(rs.getString("phone"));
                        u.setPassword(rs.getString("password"));
                        u.setActiveYn(rs.getBoolean("active_yn"));
                        return u;


                    }, id);
        } catch (EmptyResultDataAccessException e) {
            return null;
            //we return null in case we don't find any row with given username or email

        }
        return user;
    }

//    public User findByUsername(String username){
//        String query="SELECT id,name,email,username,phone,pwd,active_yn from user WHERE username=?";
//        User user;
//        try{user=jdbcTemplate.queryForObject(query,
//                (rs,rownum)->{
//                    User u=new User();
//                    u.setId(rs.getInt("id"));
//                    u.setName(rs.getString("name"));
//                    u.setEmail(rs.getString("email"));
//                    u.setUsername(rs.getString("username"));
//                    u.setPhone(rs.getLong("phone"));
//
//
//                    u.setPwd(rs.getString("pwd"));
//                    u.setActive_yn(rs.getInt("active_yn"));
//                    return u;
//
//
//
//                },username);}catch(EmptyResultDataAccessException e){return null;}
//        return user;
//    }

    public void add(String name, String email, String password,String phone) {
        String query="INSERT INTO users(name,email,password,phone,active_yn) values(?,?,?,?,?)";
        jdbcTemplate.update(query,name,email,password,phone,true);
        System.out.println("repo of register");
    }
}