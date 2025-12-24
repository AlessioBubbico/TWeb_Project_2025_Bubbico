package it.unito.tweb.catalogservice.repository;

import it.unito.tweb.catalogservice.model.Profile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProfileRepository extends JpaRepository<Profile, String> {

    List<Profile> findAllByUsernameIn(List<String> usernames);
}
