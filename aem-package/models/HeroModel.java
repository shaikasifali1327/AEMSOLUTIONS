package com.aemsolutions.core.models;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(adaptables = Resource.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HeroModel {

    @ValueMapValue
    private String title;

    @ValueMapValue
    private String accentTitle;

    @ValueMapValue
    private String description;

    @ValueMapValue
    private String ctaLink;

    @ValueMapValue
    private String ctaText;

    public String getTitle() {
        return title;
    }

    public String getAccentTitle() {
        return accentTitle;
    }

    public String getDescription() {
        return description;
    }

    public String getCtaLink() {
        return ctaLink;
    }

    public String getCtaText() {
        return ctaText;
    }
}
