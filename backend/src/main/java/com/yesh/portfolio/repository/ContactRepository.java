package com.yesh.portfolio.repository;

import com.yesh.portfolio.model.ContactMessage;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactRepository extends CrudRepository<ContactMessage, Long> {
}
