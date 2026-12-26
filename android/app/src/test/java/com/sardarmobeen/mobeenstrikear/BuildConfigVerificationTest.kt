package com.sardarmobeen.mobeenstrikear

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class BuildConfigVerificationTest {
    @Test
    fun verifyPackageAndVersion() {
        assertEquals("com.sardarmobeen.mobeenstrikear", BuildConfig.APPLICATION_ID)
        assertEquals("8.1.2", BuildConfig.VERSION_NAME)
        assertTrue(BuildConfig.VERSION_CODE >= 16)
    }
}
