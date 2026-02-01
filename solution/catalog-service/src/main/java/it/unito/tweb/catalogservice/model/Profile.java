package it.unito.tweb.catalogservice.model;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Profile entity representing user profile information.
 */
@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @Column(nullable = false, unique = true)
    private String username;

    @Column(name="gender")
    private String gender;

    @Column(name="birthday")
    private String birthday;

    @Column(name="location")
    private String location;

    @Column(name ="joined")
    private String joined;

    @Column(name = "watching")
    private Integer watching;

    @Column(name = "completed")
    private Integer completed;

    @Column(name = "on_hold")
    private Integer onHold;

    @Column(name = "dropped")
    private Integer dropped;

    @Column(name = "plan_to_watch")
    private Integer planToWatch;

    public Profile() {
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getBirthday() {
        return birthday;
    }

    public void setBirthday(String birthday) {
        this.birthday = birthday;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getJoined() {
        return joined;
    }

    public void setJoined(String joined) {
        this.joined = joined;
    }

    public Integer getWatching() {
        return watching;
    }

    public void setWatching(Integer watching) {
        this.watching = watching;
    }

    public Integer getCompleted() {
        return completed;
    }

    public void setCompleted(Integer completed) {
        this.completed = completed;
    }

    public Integer getOnHold() {
        return onHold;
    }

    public void setOnHold(Integer onHold) {
        this.onHold = onHold;
    }

    public Integer getDropped() {
        return dropped;
    }

    public void setDropped(Integer dropped) {
        this.dropped = dropped;
    }

    public Integer getPlanToWatch() {
        return planToWatch;
    }

    public void setPlanToWatch(Integer planToWatch) {
        this.planToWatch = planToWatch;
    }
}
